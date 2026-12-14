const express = require('express')
const app = express()
const PORT = 8000



const rappers = {

    '21 savage':{
    'age': 29,
    'birthName': 'Sheyaa Bin Abraham-Joseph',
    'birthLocation': 'London, England'
},
    'eminem': {
        'name': "Marshall Matthers",
        'age': 45,
        'birthLocation': 'Detroit, Michigan'
    }

}

app.get('/' , (request,response)=>{
    
  response.sendFile(__dirname + '/index.html')

})

app.get('/api/:name', (request, response)=>{
    const rapperName = request.params.name.toLocaleLowerCase()
})

app.listen(PORT, ()=>{
    console.log(`The Server is now running on ${PORT}.`)
})