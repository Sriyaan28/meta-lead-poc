
import exp from 'express'

const router = exp.Router()

// =====================================================
// META WEBHOOK VERIFICATION
// =====================================================

router.get('/', (req, res) => {

    const mode = req.query['hub.mode']
    const token = req.query['hub.verify_token']
    const challenge = req.query['hub.challenge']

    if (
        mode === 'subscribe' &&
        token === process.env.META_VERIFY_TOKEN
    ) {
        console.log('WEBHOOK VERIFIED')
        return res.status(200).send(challenge)
    }

    return res.sendStatus(403)
})

export default router
