import { icon } from "@fortawesome/fontawesome-svg-core";
import { faFolder } from "@fortawesome/free-regular-svg-icons";

const registry = {
  folder: faFolder,
};

export default function fa(name, options = {}) {
  return icon(registry[name], options).html.join("");
}
