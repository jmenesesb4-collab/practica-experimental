const selectDiasProduccion = document.getElementById('id-select-dias')
const btnCargarProduccion = document.getElementById('id-btn-cargar-produccion')
const btnPresentar = document.getElementById('id-btn-presentar-produccion')
const txtPresentar = document.getElementById('id-listado-produccion')
const btnMayorProduccion = document.getElementById('id-btn-mayor-produccion')
const txtMayorProduccion = document.getElementById('id-txt-mayor-produccion')

let vectorProduccion = []
const diasSemana = ['Lunes','Martes', 'Miercoles','Jueves','Viernes','Sabado','Domingo']

btnCargarProduccion.addEventListener('click', function (e){
    const dimension = selectDiasProduccion.value
    cargarProduccion(dimension)
})

btnPresentar.addEventListener('click',function (e) {
    txtPresentar.value = vectorProduccion.join(', ')
})

btnMayorProduccion.addEventListener('click', function (e){
    const indice = mayorProduccion()

    const mayor  = vectorProduccion[indice]
    const dia = diasSemana[indice]

    txtMayorProduccion.value = 'Dia'+ dia + ' valor:' + mayor
})

function cargarProduccion (dimension){
    for(let i = 0 ; i < dimension; i++) {
        const numAleatorio = Math.ceil(Math.random()* 1000)
        vectorProduccion[i] = numAleatorio
    }
}

function mayorProduccion(){
    let mayor = 0
    let index = 0
    for(let i = 0; i < vectorProduccion.length; i++){
        const produccion = vectorProduccion[i]
        if (produccion > mayor){
            mayor =  produccion
            index = i
        }
    }
    return index
}