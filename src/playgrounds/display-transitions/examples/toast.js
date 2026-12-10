// Show the toast; hide it four seconds after the last click. The CSS does the motion.
{
  const toast = document.getElementById("saved-toast");
  let timer;
  document.getElementById("save-draft").addEventListener("click", () => {
    if (!toast.matches(":popover-open")) toast.showPopover();
    clearTimeout(timer);
    timer = setTimeout(() => toast.hidePopover(), 4000);
  });
}
