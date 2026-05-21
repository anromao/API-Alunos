
const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

//criando array dados dos alunos
let alunos = [
    { id: 1, nome: 'Andre', curso: 'node.js' },
    { id: 2, nome: 'Thiago', curso: 'React' },
    { id: 3, nome: 'Cezar', curso: 'Banco de Dados' },
    { id: 4, nome: 'Dermival', curso: 'progamação web' },
    { id: 5, nome: 'Luana', curso: 'progamação C##' }
]

//listando alunos
app.get('/alunos', (req, res) => {
    res.json(alunos)
})
//lista alunos pelo id
app.get('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)
    const aluno = alunos.find(idal => idal.id === id)
    if (!aluno) {
        return res.status(404).json({
            erro: 'aluno não encontrado'
        })
    }
    res.json(aluno)
})

//cadastrando alunos
app.post('/alunos', (req, res) => {
    const novoAluno = req.body
    alunos.push(novoAluno)
    res.status(201).json({
        mensagen: 'aluno cadastrado',
        aluno: novoAluno
    })
})
//atualizando alunos
app.put('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)
    const dados = req.body
    const index = alunos.findIndex(idal => idal.id)
    if (index === -1) {
        return res.status(404).json({
            erro: 'aluno não encontrado'
        })

    }
    alunos[index] = dados
    res.json({
        mensagem: 'aluno atualizado',
        aluno: dados
    })
})

//excluindo alunos
app.delete('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)
    alunos = alunos.filter(idal => idal.id !== id)
    res.json({
        mensagem: "aluno Removido"
    })

})
//execultando servidor web
app.listen(port, () => {
    console.log(`servidor rodando em http://localhost:${port}`)
})
