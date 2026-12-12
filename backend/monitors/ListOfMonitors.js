const { monitorsList } = require("../database/monitor");

async function ListOfMonitors(){
 try{
 const list  = await monitorsList();
 if(!list){
    console.log("List is Null");
 }
    console.log("List is: ", list);

}
 catch(error){
    console.log("Error found while retrieving list", error);
 }
}
module.exports = { ListOfMonitors };