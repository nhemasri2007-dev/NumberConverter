function converter()
{
    const num = parseFloat(document.getElementById("num").value);
    const se = document.getElementById("se").value;
    const result = document.getElementById("result");
    if(isNaN(num))
    {
        result.textContent ="Please enter a number";
        result.style.color ="red";
        return;
    }
   let converted = "";
    if(se=="Octal")
    {
        converted = num.toString(8);
    }
    else if(se=="Hexadecimal")
    {
        converted = num.toString(16).toUpperCase();
    }
    
    document.getElementById('result').textContent = `Converted value of ${se} : ${converted}`;
    
}