import path from "path"
import fs from "fs"

const content = path.resolve('src/data/messages.json')

const cleanText = (text) => {
    return text.toLowerCase().replace(/[.,!?;()"'-]/g, "")
}

const findAnswer = (queries, message) => {

    const cleanedMessage = cleanText(message)
    let bestCoincidence = null
    let coincidencePossible = []

    queries.forEach(query => {

        let amountCoincidence = query.keywords.filter(keyword => cleanedMessage.includes(cleanText(keyword))).length

        if (amountCoincidence > 0) {
            coincidencePossible.push({ id: query.id, amountCoincidence })
        }

        if (!bestCoincidence || amountCoincidence > bestCoincidence.amountCoincidence) {
            bestCoincidence = { ...query, amountCoincidence }
        }
    });

    return { bestCoincidence: bestCoincidence?.amountCoincidence > 0 ? bestCoincidence : null, coincidencePossible }

}

export const makeQuery = (req, res) => {
    const { message } = req.body

    const data = JSON.parse(fs.readFileSync(content, "utf-8"))

    const { bestCoincidence, coincidencePossible } = findAnswer(data.queries, message)

    if (!bestCoincidence) {

        const sugg = coincidencePossible.length > 0 ? `¿Quizás quisiste decir ${coincidencePossible[0].id}?` : 
        `Intenta preguntar sobre: ${data.queries.map(q => q.id).join(", ")}`
        
        return res.json({
            answer: "No he comprendido la pregunta. " + sugg
        })
    }

    const answer = bestCoincidence.answers[Math.floor(Math.random() * bestCoincidence.answers.length)]
    res.json({
        answer
    })
}