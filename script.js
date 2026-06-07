var textbox = document.getElementById("textbox")
var charcount = document.getElementById("charcount")
var remaining = document.getElementById ("remaining")
var warning = document.getElementById("warning")
var thanksnote= document.getElementById("thanksnote")
var clearbtn = document.getElementById("Clearbtn")

textbox.disabled = false

textbox.addEventListener("input", function(){
   var length =  textbox.value.length
   charcount.textContent = length+"/200 characters"
   var remainingcount = 200-length
   remaining.textContent = "The remaining characters:"+remainingcount
   textbox.style.border = "2px solid green"

   if(length>=200){
    textbox.disabled = true
    warning.textContent = "Character Exceeds the limit"
    thanksnote.textContent ="Thanks for sharing about yourself!"
    textbox.style.border = "2px solid red"
   
   }else{
    warning.textContent = ""
    
   }

   clearbtn.addEventListener("click", function(){
        location.reload()

   })
})