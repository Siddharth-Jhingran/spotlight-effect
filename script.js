var spotlight = document.querySelector('.spotlight');

var images = ['https://images6.alphacoders.com/833/thumb-1920-833321.jpg',
              'https://images7.alphacoders.com/740/thumb-1920-740446.jpg',
              ];
spotlight.addEventListener('mousemove', (dets) => {
    console.log(dets.clientX, dets.clientY);
    console.log("Jai Shree Ram");
    
    document.body.style.setProperty('--x', dets.clientX + 'px');
    document.body.style.setProperty('--y', dets.clientY + 'px');
});
