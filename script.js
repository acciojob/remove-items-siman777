const removeButton =document.querySelector('input[type="button"]');
const dropdown = document.querySelector("#colorSelect");


removeButton .addEventListener("click",()=>{
	const index=dropdown.selectedIndex;
	if(index>=0){
		dropdown.removeChild(dropdown.options[index]);
	}
})



