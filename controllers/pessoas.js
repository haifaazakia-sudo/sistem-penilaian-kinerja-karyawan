// const model2 = require('../models/pessoas')
// const model = require('../models/index')
const print = (msg) => console.log(msg)

const index = async({Pessoa}, req, res)=>{
// const index = async(req, res)=>{
    // const pessoas = await model.models.pessoa.findAll()
    // print(model2.lista1)
    const pessoas = await Pessoa.findAll({
    order: [
        ['skor', 'DESC'],   // skor tertinggi dulu
        ['nama', 'ASC']     // kalau skor sama, urut nama A–Z
    ]
})
    res.render('pessoas/index', {pessoas})
}

const createForm = (req, res)=>{
    res.render('pessoas/create')
}

const createProcess = async({Pessoa}, req, res)=>{
    const { nama, kewarganegaraan, jabatan, kehadiran, produktivitas } = req.body

    const skor = (Number(kehadiran) * 0.4) + (Number(produktivitas) * 0.6)

    let kategori = ''
    if (skor >= 85) {
        kategori = 'Baik'
    } else if (skor >= 70) {
        kategori = 'Cukup'
    } else {
        kategori = 'Perlu Evaluasi'
    }

    await Pessoa.create({
        nama,
        kewarganegaraan,
        jabatan,
        kehadiran,
        produktivitas,
        skor,
        kategori
    })

    res.redirect('/pessoas')
}


const deleteOne = async({Pessoa}, req, res)=>{
    await Pessoa.destroy({
        where: {
            id: req.params.id
        }
    })
    res.redirect('/pessoas')
}

const about = (req, res)=>{
    // print(model2.lista2)
    res.render('pessoas/about')
}

const editForm = async({Pessoa}, req, res)=>{
    console.log(req.params.id)
    const pessoa = await Pessoa.findByPk(req.params.id)
    res.render('pessoas/edit', {pessoa})
}

const editProcess = async({Pessoa}, req, res)  =>{
    await Pessoa.update(req.body, {
        where: {
            id: req.params.id
        }
    })
    res.redirect('/pessoas')
}

module.exports = {
    index,
    about,
    createForm,
    createProcess,
    deleteOne,
    editForm,
    editProcess
}

