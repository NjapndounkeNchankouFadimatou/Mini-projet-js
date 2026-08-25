const http = require('http')
const repo = require('./src/repository')
const validate = require('./src/validation')
const util = require('./src/utils')

const PORT = 3000


const server = http.createServer(async (req, res) => {
    const { method, pathname, query } = util.parseRequest(req)
    const detailMatch = util.matchRoute(pathname, "/api/tasks/:id")
    console.log(`method:${method}, pathname:${pathname}`);
    try {
        if (method === 'GET' && detailMatch) {
            const task = await repo.TaskById(Number(detailMatch.id))
            if (!task) return util.SendJSON(res, 404, { error: "Not found Task" })
            return util.SendJSON(res, 200, task)
        }

        if (method === 'GET' && "/api/tasks?status=pending") {
            const statusGet = await repo.taskByStatus(req)

            if (!statusGet) return util.SendJSON(res, 404, { error: "Not found" })
            return util.SendJSON(res, 200, statusGet)

        }

        if (method === 'GET' && "/api/tasks?priority=high") {
            const priorityGet = await repo.TaskByPriority(req)

            if (!priorityGet) return util.SendJSON(res, 404, { error: "Not found" })
            return util.SendJSON(res, 200, priorityGet)

        }

        if (method === "POST" && pathname === "/api/tasks") {
            const body = await util.parseBody(req)
            // const ValidateTask = validate.ValidatedTask(body)
            const created = await repo.create(body)
            return util.SendJSON(res, 400, created)
        }

        if (method === 'PUT' && detailMatch) {
            const id = Number(detailMatch.id)
            const body = await util.parseBody(req)
            const taskUpd = await repo.UpdateTask(id)
            const validateUpd = validate.ValidateTask(taskUpd)
            if (!validateUpd) {
                return util.SendJSON(res, 400, validateUpd)
            }
            return util.SendJSON(res, 200, taskUpd)

        }

        if (method === 'DELETE' && detailMatch) {
            const id = Number(detailMatch.id)
            const delTask = await repo.remove(id)
            if (delTask) {
                return util.SendJSON(res, 200, { message: "Task Successfully deleted!!" })
            }
            return util.SendJSON(res, 404, { error: "Not found!!" })
        }
        util.SendJSON(res, 404, { error: "Route not found" })
    }
    catch (error) {
        //util.SendJSON(res, 500, { error: error.message })
        console.log(error)
    }

});


server.listen(PORT, () => { console.log("Le server tourne sur http://localhost:3000") })