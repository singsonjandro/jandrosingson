document.addEventListener("DOMContentLoaded", () => {
    // Check if the animation has already been run this session
    if (sessionStorage.getItem("typingDone")) {
      // Show elements instantly (skip animation)
      document.getElementById("heading1").style.display = "block";
      document.getElementById("heading2").style.display = "block";
      document.getElementById("heading3").style.display = "block";
      document.getElementById("intro").style.display = "block";
      return;
    }
  
    // Otherwise, run the typing animation
    const elements = [
      document.getElementById("heading1"),
      document.getElementById("heading2"),
      document.getElementById("heading3"),
      document.getElementById("intro")
    ];
  
    function typeElement(index) {
      const el = elements[index];
      const text = el.textContent;
      el.textContent = "";
      el.style.display = "block";
  
      let i = 0;
      function typeChar() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          setTimeout(typeChar, 15);
        } else if (index + 1 < elements.length) {
          setTimeout(() => typeElement(index + 1), 300);
        } else {
          // Animation completed, mark it as done for this session
          sessionStorage.setItem("typingDone", "true");
        }
      }
  
      typeChar();
    }
  
    typeElement(0);
  });