f=require("fs");
[i]=f.readdirSync("/input")
f.writeFileSync(`/output/${i.slice(0,-2)}out`,(f.readFileSync("/input/"+i)+"").replace(/([^\n])([^\n])/gu,"$2$1"))
