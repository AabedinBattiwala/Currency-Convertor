const base_url="https://api.frankfurter.app/latest?from=USD&to=INR";
const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");


for(let select of dropdowns)
{
    for(currcode in countryList){
        let newoption=document.createElement("option");
        newoption.innerText=currcode;
        newoption.value=currcode;

        if(select.name==="from" && currcode === "USD"){
            newoption.selected="selected";
        }else if(select.name==="to" && currcode==="INR"){
                newoption.selected="selected";
            }
        select.append(newoption);
}
select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
})

}

const updateflag=(element)=>{
    let currcode=element.value;
    let countrycode=countryList[currcode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
};


btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector("form input");
    let amtval = amount.value;

    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";
    }

    const url = `https://open.er-api.com/v6/latest/${fromcurr.value}`;

    try {
        let res = await fetch(url);
        let data = await res.json();

        let rate = data.rates[tocurr.value];
        let finalAmount = amtval * rate;
        msg.innerText=`${amtval} ${fromcurr.value}=${finalAmount} ${tocurr.value}`;

        console.log(`${amtval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`);

    } catch (err) {
        console.log("Error:", err);
    }
});