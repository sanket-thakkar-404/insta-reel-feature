const allReels = document.querySelector('.all-reels')

const reels = [
  {
    username: "sanket_thakkar",
    profilePhoto: "https://randomuser.me/api/portraits/men/11.jpg",
    isFollowed: false,
    isLiked: false,
    commentCount: 12,
    likeCount: 120,
    shareCount: 4,
    saveCount: 8,
    isSaved: false,
    video: "./Reels/reel1.mp4",
    caption: "Growth starts when comfort ends",
    isMute: false,
  },
  {
    username: "devraj_codes",
    profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
    isFollowed: true,
    isLiked: false,
    commentCount: 5,
    likeCount: 90,
    shareCount: 2,
    saveCount: 3,
    isSaved: false,
    video: "./Reels/reel2.mp4",
    caption: "Coffee + Code = My daily ritual",
    isMute: false,
  },
  {
    username: "mira_uiux",
    profilePhoto: "https://randomuser.me/api/portraits/women/18.jpg",
    isFollowed: true,
    isLiked: true,
    commentCount: 18,
    likeCount: 240,
    shareCount: 6,
    saveCount: 15,
    isSaved: true,
    video: "./Reels/reel3.mp4",
    caption: "Design speaks louder than words",
    isMute: false,
  },
  {
    username: "rahul_js",
    profilePhoto: "https://randomuser.me/api/portraits/men/44.jpg",
    isFollowed: false,
    isLiked: true,
    commentCount: 2,
    likeCount: 30,
    shareCount: 0,
    saveCount: 1,
    isSaved: false,
    video: "./Reels/reel4.mp4",
    caption: "Breaking bugs, not vibes",
    isMute: false,
  },
  {
    username: "ananya_dev",
    profilePhoto: "https://randomuser.me/api/portraits/women/47.jpg",
    isFollowed: true,
    isLiked: false,
    commentCount: 0,
    likeCount: 10,
    shareCount: 1,
    saveCount: 0,
    isSaved: false,
    video: "./Reels/reel5.mp4",
    caption: "Small steps create big stories",
    isMute: false,
  },
  {
    username: "vishal_builder",
    profilePhoto: "https://randomuser.me/api/portraits/men/60.jpg",
    isFollowed: false,
    isLiked: false,
    commentCount: 7,
    likeCount: 85,
    shareCount: 3,
    saveCount: 2,
    isSaved: false,
    video: "./Reels/reel6.mp4",
    caption: "Build. Break. Learn. Repeat.",
    isMute: false,
  },
  {
    username: "neha_designs",
    profilePhoto: "https://randomuser.me/api/portraits/women/53.jpg",
    isFollowed: true,
    isLiked: true,
    commentCount: 14,
    likeCount: 300,
    shareCount: 9,
    saveCount: 22,
    isSaved: true,
    video: "./Reels/reel7.mp4",
    caption: "Art is my escape",
    isMute: false,
  },
  {
    username: "kartik_frontend",
    profilePhoto: "https://randomuser.me/api/portraits/men/26.jpg",
    isFollowed: false,
    isLiked: false,
    commentCount: 1,
    likeCount: 20,
    shareCount: 0,
    saveCount: 1,
    isSaved: false,
    video: "./Reels/reel8.mp4",
    caption: "Just shipping pixels all day",
    isMute: false,
  },
  {
    username: "riya_coder",
    profilePhoto: "https://randomuser.me/api/portraits/women/15.jpg",
    isFollowed: true,
    isLiked: false,
    commentCount: 9,
    likeCount: 150,
    shareCount: 3,
    saveCount: 6,
    isSaved: false,
    video: "./Reels/reel9.mp4",
    caption: "Consistency beats talent",
    isMute: false,
  },
  {
    username: "aadil_mongo",
    profilePhoto: "https://randomuser.me/api/portraits/men/72.jpg",
    isFollowed: false,
    isLiked: true,
    commentCount: 4,
    likeCount: 75,
    shareCount: 1,
    saveCount: 5,
    isSaved: true,
    video: "./Reels/reel10.mp4",
    caption: "Data never lies",
    isMute: false,
  }
];



// -----------------------------------------
// 1. Reels GENERATION
// -----------------------------------------


function allData() {
  let sum = ''
  reels.forEach((elem, idx) => {
    sum = sum + ` <div class="reel">
                <aside>
              <div class="like sidebar" id='${idx}'>
                <h4 class="like-icon">${elem.isLiked ? '<i class="ri-heart-3-fill liked"> </i> ' : '<i class="ri-heart-line"></i>'}</h4>
                <h5>${elem.likeCount}</h5>
              </div>
              <div class="comment sidebar">
                <h4 class="search-icon"><i class="ri-chat-3-line"></i></h4>
                <h5>${elem.commentCount}</h5>
              </div>
              <div class="share sidebar">
                <h4 class="share-icon"><i class="ri-send-plane-fill"></i></h4>
                <h5>${elem.shareCount}</h5>
              </div>
               <div class="save sidebar">
                <h4 class="save-icon"><i class="ri-bookmark-line"></i></h4>
                <h5>${elem.saveCount}</h5>
              </div>
              <div class="menu sidebar">
                <h4 class="menu-icon"><i class="ri-more-2-line"></i></h4>
              </div>
              <div class="songs sidebar">
                <div class="song"></div>
              </div>
            </aside>
              <div class="mutebtn mute-icon" id='${idx}'>
                ${elem.isMute ? '<i class="ri-volume-up-line"></i>' : '<i class="ri-volume-mute-line"></i>'} 
            </div>
               <video src="${elem.video}"muted loop></video>
               <div class="love-icon">
              <h4><i class="ri-heart-3-fill"></i></h4>
            </div>
              <div class="bottom-bar">
                <div class="user">
                  <div class="profile">
                    <img src="${elem.profilePhoto}" alt="">
                  </div>
                  <h3>${elem.username}</h3>
                  <button class="follow">Follow</button>
                </div>
                <div class="caption">
                  <p>${elem.caption}</p>
                </div>
                <div class="music">
                  <i class="ri-music-line"></i>
                  <p>muisic.mp3 orginal music</p>
                </div>
              </div>
            </div>`


  })

  allReels.innerHTML = sum
}
allData()


// -----------------------------------------
// 2. PLAY / PAUSE USING INTERSECTION OBSERVER
// -----------------------------------------
let globalMuted = true;
const videos = document.querySelectorAll("video");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;

      if (entry.isIntersecting) {
        video.play();
        video.muted = globalMuted    // active reel plays
      } else {
        video.pause();    // others pause
      }
    });
  },
  { threshold: 0.6 }
);

videos.forEach((v) => observer.observe(v));

// -----------------------------------------
// 3. like icon TAP LIKE
// -----------------------------------------

allReels.addEventListener("click", (e) => {
  const likeBox = e.target.closest('.like')
  if (!likeBox) return;

  // console.log(likeBox)

  if (reels[likeBox.id].isLiked == false) {
    reels[likeBox.id].likeCount++;
    reels[likeBox.id].isLiked = true

    // console.log(reels[likeBox.id].likeCount)
  } else {
    reels[likeBox.id].likeCount--;
    reels[likeBox.id].isLiked = false
    //  console.log(reels[likeBox.id].likeCount)
  }
  allData()

});

// -----------------------------------------
// 4. DOUBLE TAP LIKE
// -----------------------------------------

allReels.addEventListener('dblclick', (e) => {
  const reel = e.target.closest('.reel')
  const love = reel.querySelector('.love-icon')

  const likeBox = reel.querySelector('.like')
  const id = Number(likeBox.id)
  // console.log(id)
  if (!reel) return;


  if (reels[id].isLiked == false) {
    reels[id].likeCount++;
    reels[id].isLiked = true
    setTimeout(() => {
      allData()
    }, 800)
    // console.log(reels[id].likeCount)
  } else {
    reels[id].likeCount--;
    reels[id].isLiked = false
    // console.log(reels[id].likeCount)
    allData()
  }

  love.style.opacity = 1
  love.style.transform = ` translate(-50%, -50%) scale(1.2)`;


  setTimeout(() => {
    love.style.top = '10%';
  }, 500);
  setTimeout(() => {
    love.style.opacity = 0;
  }, 800);
  setTimeout(() => {
    love.style.top = '50%';
    love.style.transform = ` translate(-50%, -50%) scale(0)`
  }, 900);

})

// -----------------------------------------
// 5. MUTE / UNMUTE LOGIC
// -----------------------------------------

allReels.addEventListener("click", (e) => {

  const reel = e.target.closest('.reel')
  const muteIcon = reel.querySelector('.mute-icon');
  const video = reel.querySelector('video')

  console.log(video)

  globalMuted = !globalMuted

  document.querySelectorAll(".mute-icon").forEach(btn => {
    btn.innerHTML = globalMuted
      ? '<i class="ri-volume-mute-line"></i>'
      : '<i class="ri-volume-up-line"></i>';
  });

  video.muted = globalMuted
  console.log(muteIcon.id)
  if (!muteIcon) return;

  console.log(reels[muteIcon.id].isMute)
  // muteIcon.innerHTML = video.muted
  //   ? '<i class="ri-volume-mute-line"></i>'
  //   : '<i class="ri-volume-up-line"></i>';

  muteIcon.style.opacity = 1
  muteIcon.style.transform = ` translate(-50%, -50%) scale(1.2)`;

  setTimeout(() => {
    muteIcon.style.opacity = 0;
  }, 800);
  setTimeout(() => {
    muteIcon.style.transform = ` translate(-50%, -50%) scale(0)`
  }, 900);

});



