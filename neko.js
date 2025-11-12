async function getNeko() {
  const response = await fetch('https://nekos.best/api/v2/neko')

  if (!response.ok) {
    throw new Error(response.status);
  }

  const json = await response.json()
  return json.results[0].url; 
}

function setImg(url) {
  const img = new Image();
  img.src = url;

  img.onload = () => {
    document.getElementById("neko").src = url;
  };

}

function setFavicon(url) {
    document.getElementById("favicon").href = url;
}



function updateNeko(){
  getNeko().then(url => {
    if (url) {
      setImg(url);
      setFavicon(url);
      getPalette();
    }
  });
}


function getPalette(){
  let colorThief = new ColorThief();
  let colors = colorThief.getPalette(document.getElementById("neko"));
  const shootingStars = document.getElementsByClassName("shooting-star");

  for (let i = 0; i < shootingStars.length; i++) {
    const color = colors[i];
    shootingStars[i].style.background = `linear-gradient(115deg, rgb(${color[0]}, ${color[1]}, ${color[2]}), transparent)`;
  }

}


updateNeko();
setInterval(updateNeko, 30000);
