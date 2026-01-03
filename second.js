// git init
// git add .
// git commit -m " any description about changes"
const element1= React.createElement("h1",{id:"first",className:"khushi"},"Hello World!");
const element2=React.createElement("h2",{id:"first",className:"khushi"},"Kese h Aap");
const elementRoot= React.createElement("div",{id:"elementRoot"},[element1,element2]);
const reactRoot= ReactDOM.createRoot(document.getElementById('root'));
reactRoot.render(elementRoot);