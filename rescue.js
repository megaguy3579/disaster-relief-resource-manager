console.log("SCENARIO : A flood has affected several village.\nA rescue team is transporting emergency supplies.\n My program help them and manage their recovery.");
console.log("==================================================\n  DASHBOARD - RELIEF RESOURCE MANAGER\n================================================== ");
let supplies  = ['water','rice','medicine','blanket','milk','torch'];
console.log("Available Supplies:", supplies);
console.log("Task 1 is successfully completed!");
console.log("------------------------------------------------------------------------");
console.log("Priority Supplies:");
let priority_supplies = supplies.slice(2,5);
console.log(priority_supplies);
console.log("Task 2 is successfully completed!");
console.log("-----------------------------------------------------------------------");
console.log("New supplies arrive:");
supplies.unshift("emergency kit");//add in beginning
supplies.push("power bank");//add in end
console.log("At end : power bank\n At beginning : emergency kit ");
console.log("Updated list of supplies: \n");
for(let i = 0 ; i < supplies.length; i++) {
console.log(supplies[i]);
}
console.log("Task 3 is successfully completed!"); 
console.log("----------------------------------------------------------------------");
console.log("Last item is damaged. so removing that item from the list.");
console.log("Damaged item removed:",supplies[supplies.length - 1]);
supplies.pop();//pop last item
for(pos = 0 ; pos < supplies.length; pos ++ ) {
    console.log(".",supplies[pos]);
}
console.log("Task 4 is successfully completed! ");
console.log("----------------------------------------------------------------------");
console.log("By mistake, first item of list of supplies has sent to another rescue team. ");
supplies.shift();//removes first item
console.log("Updated list of supplies:");
for(let idx = 0; idx < supplies.length; idx ++) {
    console.log(".",supplies[idx]);
}console.log("Task 5 is successfully completed!");
console.log("----------------------------------------------------------------------");
console.log("Replacing some supplies with  some new supplies .");
supplies.splice(1,2,"Baby food","Solar lamp");
console.log("Updated list after replacing some items:");
for(let index = 0 ; index < supplies.length; index ++) {
    console.log(".",supplies[index]);

}console.log("Task 6 is completed successfully!");
console.log("----------------------------------------------------------------------");
console.log("Now, Inspecting every item in list:");
for ( let check = 0; check < supplies.length ; check ++) {
    console.log(". Checking",supplies[check],"....\nReady");
}console.log("Task 7 ia completed successfully!");
console.log("----------------------------------------------------------------------");
console.log("By use of arrow function ,have to print total supplies.");

let total = 0;
const showsupplycount = (arr)=> {
    total = arr.length;
    console.log("Total supplies:",total);
};
showsupplycount(supplies);
console.log("Task 8 is completed succcessfully!");
console.log("----------------------------------------------------------------------");
console.log("Checking for item Medicine , it exists or not.");
let search_item = "medicine";
let found = false;
for (let c = 0 ; c < supplies.length; c ++) {
    if (search_item === supplies[c]) {
        found = true;
        break ;
    
    }
    if (found == true){
        console.log("medicine is still in array.");
    }else {
        console.log("medicine not exist");
    }
}
console.log("Task 9 is completed successfully!");
console.log("----------------------------------------------------------------------");
console.log("Backup inventory");
let backup_supplies = supplies.slice(0);
console.log ("Supplies list for backup:", backup_supplies);

console.log("Now modifying in original list of supply.");
supplies.splice(2,3 ,"clothes","money");
console.log("Original list of supplies after modifying: ");
for (let v = 0 ; v < supplies.length; v ++){
    console.log( supplies[v],"\n");
}
console.log("Now , printing both arrays:");
console.log("Backup_supply array :", backup_supplies);
console.log("Original supply array :", supplies);
console.log("we've observed that backup supplies did not change.");
console.log("Task 10 is completed successfully!");
console.log("----------------------------------------------------------------------");
console.log("BONUS CHALLANGE:");
display_supplies  = (arr) => {
    for(let s = 0 ; s < arr.length; s ++) {
        
        console.log((s + 1) +".",arr[s]);
    }
}
console.log("Displaying Supplies:");
console.log(display_supplies(supplies));
console.log("Bonus Challenge has completed successfully!");
console.log("----------------------------------------------------------------------");
