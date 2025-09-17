displayLoader();
function scrollDown(){
  document.getElementById('scrollDownPos').scrollIntoView({ behavior: "smooth" });
};

// document.addEventListener('scroll', function(e) {
// // console.log("scroll", e)
// })

document.addEventListener('DOMContentLoaded', function() {
    var header = document.getElementsByTagName('header')[0];
  
    // Scroll event listener
    window.addEventListener('scroll', function() {
      var scrollPosition = window.scrollY;
  
      // Check if user has scrolled past the first page
      if (scrollPosition > 100) {
        header.classList.add('addBg');
      } else {
        header.classList.remove('addBg');
      }
    });
  });
function displayLoader(){
    const loader = document.getElementById('loading');
    document.body.style.overflow = "hidden";
    // console.log(loader);
    setTimeout(function () {
        loader.classList.add('inactive');
        document.body.style.overflowY = "scroll";
        // console.log(loader);
    }, 1000);
}