const express = require('express')
const app = express()
const PORT = 8000
const cors = require('cors')

app.use(cors())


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
    },
    'unkown':{
        'age': "unknown, rapper searched not found in api please try again",
        'birthName': "unknown, rapper searched not found in api please try again",
        'birthLocation': "unknown, rapper searched not found in api please try again"
    }
}

app.get('/' , (request,response)=>{
    
  response.sendFile(__dirname + '/index.html')

})

app.get('/api/:name', (request, response)=>{
    const rapperName = request.params.name.toLocaleLowerCase()
    if( rappers[rapperName]){
        response.json(rappers[rapperName])
    } else{
        response.json(rappers[unknown])
    }
})

app.listen(process.env.PORT || PORT, ()=>{
    console.log(`The Server is now running on ${PORT}.`)
})