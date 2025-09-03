const animation = ScrollReveal({
  distance: '50px',
  duration: 1500,
  delay: 300,
  reset: true,
  easing: 'ease'
});



// hero section
animation.reveal(".hero_camera", {
  delay: 200,
  origin: 'right',
  distance: '100px'
});
animation.reveal(".hero_left_con", {
  delay: 200,
  origin: 'left',
  distance: '100px'
});
animation.reveal(".hero_btnArea", {
  delay: 200,
  origin: 'bottom',
  distance: '100px'
});

animation.reveal(".hero_right", {
  delay: 300,
  origin: 'right',
  distance: '100px'
});


//about section
animation.reveal(".about_img", {
  delay: 200,
  origin: 'left',
  distance: '100px'
});

animation.reveal(".about_content", {
  delay: 300,
  origin: 'right',
  distance: '100px',
  interval: 200
});
animation.reveal(".about_texts", {
  delay: 200,
  origin: 'left',
  distance: '100px'
});

animation.reveal(".slider_container", {
  delay: 300,
  origin: 'right',
  distance: '100px',
  interval: 200
});

// skills
animation.reveal(".skillHeading", {
  delay: 400,
  origin: 'top',
  distance: '100px'
});

animation.reveal(".skills_card", {
  delay: 300,
  origin: 'bottom',
  distance: '100px',
  interval: 200
});


//services section

animation.reveal(".service_card", {
  delay: 300,
  origin: 'bottom',
  distance: '100px',
  interval: 200
});

//services section

animation.reveal(".gallery_splide", {
  delay: 300,
  origin: 'bottom',
  distance: '100px',
  interval: 200
});

// faq section
animation.reveal(".faq_content", {
  delay: 400,
  origin: 'left',
  distance: '100px'
});

animation.reveal(".video", {
  delay: 300,
  origin: 'right',
  distance: '100px',
  interval: 200
});


// footer section
animation.reveal(".footer_content", {
  delay: 300,
  origin: 'bottom',
  distance: '100px'
});

animation.reveal(".footer_last p", {
  delay: 400,
  origin: 'bottom',
  distance: '100px',
  interval: 200
});

// contact section
animation.reveal(".contact_right", {
  delay: 300,
  origin: 'right',
  distance: '100px'
});

animation.reveal(".contact_left", {
  delay: 400,
  origin: 'left',
  distance: '100px',
  interval: 200
});
