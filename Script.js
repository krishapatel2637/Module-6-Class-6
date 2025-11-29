function clearScreen()
{
    document.getElementById("result").value=""
}
function setScreenValue(value)
{
    document.getElementById("result").value+=value
}
function calculateResult()
{
    var resultelement=document.getElementById("result")
    var operator=resultelement.value.trim()
    if(operator==="")
    {
        resultelement.value="Enter an expression"
    }
    try
    {
        resultelement.value=eval(operator)
    }
    catch(error)
    {
        resultelement.value="Inavlid Input"
    }
}