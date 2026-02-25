import { Vim } from "https://esm.sh/@replit/codemirror-vim";

Vim.map("jj", "<Esc>", "insert");
Vim.map("<leader>w", ":w", "normal");

Vim.defineEx("W", "w", () => {
  alert("Saved!");
});
