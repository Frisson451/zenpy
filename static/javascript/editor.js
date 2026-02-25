
  import { EditorView, basicSetup} 
    from "https://esm.sh/codemirror";
  import { vim } 
    from "https://esm.sh/@replit/codemirror-vim";
  import { Vim } 
  from "https://esm.sh/@replit/codemirror-vim";
 import { oneDark } 
  from "https://esm.sh/@codemirror/theme-one-dark"; 

  // Vim bindings
  Vim.map("jj", "<Esc>", "insert");
  Vim.map("jk", "<Esc>", "insert");
  Vim.defineEx("w", "w", ()=> {console.log("fake save trigger")}); 

  const view = new EditorView({
    extensions: [basicSetup, vim(), oneDark],
    parent: document.getElementById("editor")
  });

