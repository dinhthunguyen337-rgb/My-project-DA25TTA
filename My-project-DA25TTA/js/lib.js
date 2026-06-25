function inBCC(n){
    let result=""
    for(let i=1;i<=10;i++)
    {
     result+=`${n} x ${i} = ${n*i} <br>`;
    }
    document.getElementById('result').innerHTML=result;
}
const productList =[
    {
        names: "F-22 Raptor (Chim Ưng)",
        price: "150.000.000 USD",
        description: "Chúa tể tàng hình, bay nhanh hơn tiếng thở dài của người yêu cũ. Mua về bao ngầu.",
        image: "data:image/jpeg;base64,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",
        linkproduct: "chi-tiet.html",
    }
]
function createItem(obj)
{
const item=document.createElement("div")
item.setAttribute("class","container-item")
const image=document.createElement("img");
image.setAttribute("src",obj.image);
image.setAttribute("alt",obj.names);
const containerImage=document.createElement("div")
containerImage.setAttribute("class","container-image")
containerImage.appendChild(image)
const containerInfor=document.createElement("div")
containerInfor.setAttribute("class","container-infor")
const names =document.createElement("p");
names.innerHTML=obj.names;
const price =document.createElement("p");
price.innerHTML=obj.price;
const description =document.createElement("p");
description.innerHTML=obj.description;
const linkproduct=document.createElement("a");
linkproduct.innerHTML="xetank";
linkproduct.setAttribute("href",obj.linkproduct);
containerInfor.appendChild(names);
containerInfor.appendChild(price);
containerInfor.appendChild(description);
containerInfor.appendChild(linkproduct);
item.appendChild(containerImage);
item.appendChild(containerInfor);
document.getElementById("productList").appendChild(item);
}
function createItemV2(obj)
{
    const list=document.getElementById("product-list")
    list.innerHTML+=`
        <div class="col">
            <div class="card product-item" style="border-radius:12px; overflow:hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.15); transition: transform 0.3s;">
                <div class="product-image" style="height:200px; overflow:hidden;">
                    <img src="${obj.image}" alt="${obj.names}" style="width:100%; height:100%; object-fit:cover; transition: transform 0.3s;">
                </div>
                <div class="card-body product-infor text-center" style="padding:15px; background: linear-gradient(135deg, #8d73c9, #16213e);">
                    <h4 class="card-title" style="color:#e94560; font-weight:bold; text-transform:uppercase; font-size:1rem;">${obj.names}</h4>
                    <h5 style="color:#f5a623; font-weight:bold; ">${obj.price}</h5>
                    <p style="text-align:justify; line-height:1.5; color:#aa2; font-size:0.85rem;">${obj.description}</p>
                    <a href="${obj.linkproduct}?masp=${obj.id}" style="display:inline-block; padding:8px 20px; background:#e94560; color:white; border-radius:20px; text-decoration:none; font-weight:bold; font-size:0.85rem;">Chi tiết →</a>
                </div>
            </div>
        </div>
    `
}

function vonglap(array)
{
    let i=0;
    while(i<array.length)
    { 
       createItemV2(array[i]);
        i++;
    }
}


