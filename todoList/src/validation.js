function ValidateTask(info) {
    const error = []
    if (!info) {
        return null;
    }
    if (info.title === "" || typeof (info.title) !== 'string' || !info.title) {
        error.push("Format du title invalide: veillez verifier!!!")
    }
    if (info.status !== "pending" || info.status !== "in progress" || info.status !== "done") {
        error.push("Format du prix invalide: veillez verifier!!!")
    }
    if (info.priority !== "Low" || info.priority !== " medium" || info.priority !== "high") {
        error.push("Format du prix invalide: veillez verifier!!!")
    }

    if (info.description === "" || typeof (info.description) !== 'string' || !info.description) {
        error.push("Format de description invalide: veillez verifier!!!")
    }

    //gerer l'automatisation de la date
    if (error.length > 0) {
        return { valid: false, error }
    }
    return { valid: true }

}
module.exports = { ValidateTask }
