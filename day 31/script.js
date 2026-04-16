let container = document.getElementById("container") 

async function getData() {
    
    let data = await fetch("https://dummyjson.com/products")
    let object = await data.json()
    let actualData = object.products

    console.log(actualData)
    mapdata(actualData)
}

getData()

function mapdata(arr){
      container.innerHTML = ""
      arr.map(function(el,i,arr){

        //card
         let card = document.createElement("div")
         card.setAttribute("class","card")

        //  image div
         let  topDiv = document.createElement("div")
         topDiv.setAttribute("class","top")
         
         let image = document.createElement("img")
         image.src = el.thumbnail
         
         topDiv.append(image)

         //bottom div
         
         let  bottomDiv = document.createElement("div")
         bottomDiv.setAttribute("class","bottom")
         
         let title = document.createElement("p")
         title.setAttribute("id","title")
         title.innerText=el.title

         let desc = document.createElement("p")
         desc.innerText=el.description

         let availibity = document.createElement("p")
         availibity.innerText= `Availibity : ${el.availabilityStatus}`

         let category = document.createElement("p")
         category.innerText=`Category : ${el.category}`

         // flex div
         let flex = document.createElement("div")
         flex.setAttribute("class","flex")

         let price = document.createElement("p")
         price.innerText=`Price : ${el.price}`

         let rating = document.createElement("p")
         rating.innerText=`Rating : ${el.rating}`

         flex.append(price,rating)

         let brand = document.createElement("p")
         brand.innerText=`Brand : ${el.brand}`

         let returnPolicy= document.createElement("p")
         returnPolicy.innerText=el.returnPolicy
         
         bottomDiv.append(title,category,brand,flex,returnPolicy,availibity)
        
         card.append(topDiv,bottomDiv)

         container.append(card)

      })
}