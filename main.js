let products = [
    {
      id: 1,
      name: "Keyboard Stiker",
      coins: 49,
      count: 11,
      image: "./img/image 22.png",
    },
    {
      id: 2,
      name: "Mars rug",
      coins: 500,
      count: 11,
      image: "./img/image 10.png",  
    },
    {
      id: 3,
      name: "Smart Watch",
      coins: 69,
      count: 211,
      image: "./img/image 23.png",
    },
    {
      id: 4,
      name: "Keyboard",
      coins: 450,
      count: 117,
      image: "./img/image 24.png",
    },
    {
      id: 5,
      name: "Mouse",
      coins: 121213,
      count: 61371,
      image: "./img/image 25 (1).png",
    },
    {
      id: 6,
      name: "Airpods",
      coins: 500,
      count: 61,
      image: "./img/image 26 (1).png",
    },
    {
      id: 7,
      name: "Power Bank",
      coins: 490,
      count: 4832,
      image: "./img/image 27 (1).png",
    },
    {
      id: 8,
      name: "Fleshka",
      coins: 6436,
      count: 453,
      image: "./img/image 28 (1).png",
    },
    {
      id: 9,
      name: "Planshet",
      coins: 4900,
      count: 1,
      image: "./img/image 29 (1).png",
    },
    {
      id: 10,
      name: "Phone",
      coins: 4956,
      count: 1,
      image: "./img/image 30 (1).png",
    },
    {
      id: 11,
      name: "Playstation",
      coins: 4900,
      count: 1,
      image: "./img/image 31.png",
    },
    {
      id: 12,
      name: "Yamdex Alisa",
      coins: 400,
      count: 56,
      image: "./img/image 32.png",
    },
  ];
let productsContainer = document.querySelector(".products-container");
  function render(productsArray  = []) {
    productsContainer.innerHTML = "";

    productsArray.forEach((p) => {
      productsContainer.innerHTML += ` <div class="card">
          <img src="${p.image}" alt="">
          <h3>${p.name}</h3>
          <div class="div1">
            <img src="./img/Coin 1.png" alt="">

            <p>${p.coins}</p>
         
          <p>${p.count} dona mavjud</p>

        </div>
     


      </div>`;
    });
  }
  render(products);

  let input = document.querySelector("input");

function searchProducts() {
  let searchValue = input.value.trim().toLowerCase();

  let products2 = products.filter((p) => {
    return p.name.toLowerCase().includes(searchValue);
  });

    render(products2);
  
}
 