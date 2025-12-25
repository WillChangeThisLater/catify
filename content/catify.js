const catImagePool = [
  "https://placekitten.com/400/300",
  "https://placekitten.com/401/401",
  "https://placekitten.com/402/302",
  "https://placekitten.com/403/303",
  "https://placekitten.com/404/304",
  "https://placekitten.com/405/305",
  "https://placekitten.com/406/306",
  "https://placekitten.com/407/307"
];

const pickCatUrl = () => catImagePool[Math.floor(Math.random() * catImagePool.length)];

const markAsCatified = (element, key) => {
  if (!element || !element.dataset) return false;
  if (element.dataset[key] === "true") return false;
  element.dataset[key] = "true";
  return true;
};

const replaceImageElement = (img) => {
  if (!img || !markAsCatified(img, "catifySrc")) return;
  const applyCat = () => {
    const cat = pickCatUrl();
    img.src = cat;
    img.removeAttribute("srcset");
    img.srcset = "";
  };
  applyCat();
  img.addEventListener("error", applyCat, { once: true });
};

const replaceSourceElement = (source) => {
  if (!source || !markAsCatified(source, "catifySrc")) return;
  const cat = pickCatUrl();
  source.srcset = cat;
  source.setAttribute("srcset", cat);
};

const hasBackgroundImage = (element) => {
  if (!element || element.nodeType !== Node.ELEMENT_NODE) return false;
  const style = window.getComputedStyle(element);
  if (!style) return false;
  const backgroundImage = style.getPropertyValue("background-image");
  return backgroundImage && backgroundImage.includes("url(");
};

const replaceBackgroundElement = (element) => {
  if (!element || !hasBackgroundImage(element) || !markAsCatified(element, "catifyBg")) return;
  const cat = pickCatUrl();
  element.style.setProperty("background-image", `url(\"${cat}\")`, "important");
  element.style.setProperty("background-size", "cover", "important");
  element.style.setProperty("background-position", "center", "important");
};

const processElement = (element) => {
  if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
  const tagName = element.tagName.toLowerCase();
  if (tagName === "img") replaceImageElement(element);
  if (tagName === "source") replaceSourceElement(element);
  replaceBackgroundElement(element);
};

const processNodeRecursive = (node) => {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return;
  processElement(node);
  for (const child of node.children) {
    processNodeRecursive(child);
  }
};

const snapshotReplace = () => {
  processNodeRecursive(document.documentElement || document.body);
};

snapshotReplace();

const observerTarget = document.documentElement || document.body;
if (observerTarget) {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList") {
        mutation.addedNodes.forEach((node) => processNodeRecursive(node));
      } else if (mutation.type === "attributes") {
        processElement(mutation.target);
      }
    }
  });
  observer.observe(observerTarget, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "srcset", "style"]
  });
}
