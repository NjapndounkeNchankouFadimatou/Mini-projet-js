const http = require('http')
const repo = require('./src/repository')
const validate = require('./src/validation')
const util = require('./src/utils')

const PORT = 3000
function SendJSON(res, status, payload) {
    res.writeHead(status, { "Content-Type": "application/json" })
    res.end(JSON.stringify(payload))
}

const server = http.createServer(async (req, res) => {
    const { method, pathname, query } = util.parseRequest(req)
    const detailMatch = util.matchRoute(pathname, "/api/tasks/:id")
    console.log(`method:${method}, pathname:${pathname}`);
    try {
        if (method === 'GET' && detailMatch) {
            const task = await repo.TaskById(Number(detailMatch.id))
            if (!product) return SendJSON(res, 404, { error: "Not found" })
            return sendJSON(res, 200, product)
        }

        if (method === 'GET' && "/api/tasks?status=pending") {
            const statusGet = await repo.taskByStatus(req)

            if (!statusGet) return sendJSON(res, 404, { error: "Not found" })
            return sendJSON(res, 200, statusGet)

        }

        if (method === 'GET' && "/api/tasks?priority=high") {
            const priorityGet = await repo.TaskByPriority(req)

            if (!priorityGet) return sendJSON(res, 404, { error: "Not found" })
            return sendJSON(res, 200, priorityGet)

        }

        if (method === "POST" && pathname === "/api/tasks") {
            const body = await util.parseBody(req)
            // const ValidateTask = validate.ValidatedTask(body)
            const created = await repo.create(body)
            return sendJSON(res, 400, created)
        }

        if (method === 'PUT' && detailMatch) {
            const id = Number(detailMatch.id)
            const body = await util.parseBody(req)
            const taskUpd = await repo.UpdateTask(id)
            const validateUpd = validate.ValidateTask(taskUpd)
            if (!validateUpd) {
                return sendJSON(res, 400, validateUpd)
            }
            return sendJSON(res, 200, taskUpd)

        }

        if (method === 'DELETE' && detailMatch) {
            const id = Number(detailMatch.id)
            const delTask = await repo.remove(id)
            if (delTask) {
                return sendJSON(res, 200, { message: "Task Successfully deleted!!" })
            }
            return sendJSON(res, 404, { error: "Not found!!" })
        }
        sendJSON(res, 404, { error: "Route not found" })
    }
    catch (error) {
        //sendJSON(res, 500, { error: error.message })
        console.log(error)
    }

});


server.listen(PORT, () => { console.log("Le server tourne sur http://localhost:3000") })