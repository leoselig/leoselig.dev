// Local preview only. On the canvas, the Design editor serves its own support.js; never publish this one.
// It covers just what these artboards use: {{holes}}, onClick, setState and <dc-import>.
window.DCLogic = class {
  constructor(props) {
    this.props = props;
    this.state = {};
  }
  setState(patch) {
    Object.assign(this.state, patch);
    this.render();
  }
};

(() => {
  const HOLE = /\{\{\s*([\w.]+)\s*\}\}/g;

  const mount = (doc, props, host, base) => {
    const template = doc.querySelector("x-dc");
    const source = doc.querySelector("script[data-dc-script]").textContent;
    const Component = new Function("DCLogic", `${source}; return Component;`)(
      window.DCLogic,
    );
    const component = new Component(props);
    const markup = template.innerHTML;
    component.render = () => {
      const values = component.renderVals();
      const box = document.createElement("template");
      box.innerHTML = markup;
      box.content.querySelectorAll("*").forEach((element) => {
        [...element.attributes].forEach(({ name, value }) => {
          const whole = value.match(/^\{\{\s*([\w.]+)\s*\}\}$/);
          if (name.startsWith("on") && whole) {
            element.removeAttribute(name);
            element.addEventListener(name.slice(2), values[whole[1]]);
          } else if (value.includes("{{")) {
            element.setAttribute(
              name,
              value.replace(HOLE, (_, key) => values[key]),
            );
          }
        });
        if (element.localName === "dc-import") importInto(element, base);
      });
      host.replaceChildren(box.content);
    };
    component.render();
  };

  const importInto = async (element, base) => {
    const url = new URL(`${element.getAttribute("name")}.dc.html`, base);
    const text = await (await fetch(url)).text();
    const props = Object.fromEntries(
      [...element.attributes].map(({ name, value }) => [
        name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase()),
        value,
      ]),
    );
    element.style.display = "block";
    mount(
      new DOMParser().parseFromString(text, "text/html"),
      props,
      element,
      url,
    );
  };

  document.addEventListener("DOMContentLoaded", () => {
    const host = document.createElement("div");
    const template = document.querySelector("x-dc");
    mount(document, {}, host, location.href);
    template.replaceWith(host);
  });
})();
