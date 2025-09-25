export const addToCart = (e) => {
  let localStorageValue = localStorage.getItem("cart");
  if (localStorageValue) {
    let parseData = JSON.parse(localStorageValue);
    let isAlreadyExist = parseData.find((data) => {
      return data.id == e.id;
    });
    if (isAlreadyExist) {
      alert("Product Already in Cart ");
    } else {
      parseData.push(e);
      localStorage.setItem("cart", JSON.stringify(parseData));
      alert("Product Added in Cart ");
    }
  } else {
    localStorage.setItem("cart", JSON.stringify([e]));
    alert("Product Added in Cart ");
  }
};
