async function getApi() {
    try {
        let { data } = await axios.get("https://fakestoreapi.com/products")
        // console.log(data);
        let container = document.querySelector(".container")
        container.innerHTML = ""

        data.map((item) => {

            // console.log(item);
            container.innerHTML +=
                ` <div class="product">
                    <div class="image">
                   <img src="${item.image}" alt="">
                    </div>
                    <div class="productInfo">
                        <h3>Title: ${item.title}</h3>
                        <span>Price: ${item.price}$</span>
                        <button>Elave et</button>
                    <button onclick="getDetail(${item.id})">Detaile get</button>
                    </div>
                </div>
`


        })

    } catch (error) {
        console.log(error);
    }
}
getApi()



function getDetail(id) {
    console.log(id);
    
    // console.log("detaile getdi");
    window.location.href = `./detail.html?productId=${id}`
}





// // ! destructing

// let obj = {
//     name: "Ali",
//     surname: "Aliyev",
//     age: "20"
// }

// let { name, age } = obj
// console.log(name);
// console.log(age);