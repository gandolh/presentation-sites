export function wireLibraryControls(root: ParentNode = document): void {
  for (const control of root.querySelectorAll<HTMLButtonElement>('.ds-lib [role="switch"]')) {
    control.addEventListener("click", () => {
      control.setAttribute("aria-checked", String(control.getAttribute("aria-checked") !== "true"));
    });
  }

  for (const tab of root.querySelectorAll<HTMLButtonElement>('.ds-lib [role="tab"]')) {
    tab.addEventListener("click", () => {
      const list = tab.closest('[role="tablist"]');
      if (!list) return;
      for (const other of list.querySelectorAll('[role="tab"]')) {
        other.setAttribute("aria-selected", String(other === tab));
      }
    });
  }

  for (const output of root.querySelectorAll<HTMLOutputElement>(".ds-lib output[for]")) {
    const input = document.getElementById(output.htmlFor.value);
    if (!(input instanceof HTMLInputElement)) continue;
    input.addEventListener("input", () => {
      output.value = input.value;
    });
  }
}
