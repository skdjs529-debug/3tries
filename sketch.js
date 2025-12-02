let cam;
let filterGif;
let gifAspect;

function preload() {
  filterGif = loadImage("ipad live 3.gif"); // GIF 업로드
}

function setup() {
  // 캔버스 크기 계산
  gifAspect = filterGif.width / filterGif.height;

  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  createCanvas(canvasWidth, canvasHeight);

  // 모바일에서도 안전하게 카메라 호출
  cam = createCapture({
    video: {
      facingMode: "user", // 셀카 모드
      width: canvasWidth,
      height: canvasHeight
    },
    audio: false
  });
  cam.elt.setAttribute('playsinline', ''); // iOS Safari 대응
  cam.hide();
}

function draw() {
  background(0); // 여백 검정

  // 카메라 미러링
  push();
  translate(width, 0);
  scale(-1, 1);
  image(cam, 0, 0, width, height);
  pop();

  // GIF 중앙 정렬
  image(filterGif, 0, 0, width, height);
}

// 화면 회전 시 캔버스와 카메라 재조정
function windowResized() {
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  resizeCanvas(canvasWidth, canvasHeight);
  cam.size(canvasWidth, canvasHeight);
}