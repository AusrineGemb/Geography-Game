

   document.querySelectorAll('.four').forEach(div => {
      div.addEventListener('click', () => {
        try {
            const h5Text = div.querySelector('h5').innerText.trim().toLowerCase().replace(/\s+/g, '-');
            window.location.href = `/${h5Text}`;
        } catch (error) {
            console.log("didn't work");
        }
         
        });
    });

  document.querySelector(".back").addEventListener("click", () => {
    try {
        window.location.href = "/";
    } catch (error) {
        console.log("Fail to go to main page");
        
    }
  })

