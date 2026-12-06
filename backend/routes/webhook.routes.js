import exp from 'express'
import { getIO } from '../config/socket.js'

const router = exp.Router()

// META WEBHOOK VERIFICATION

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

// META WEBHOOK EVENT RECEIVER
router.post('/', async (req, res) => {
    console.log('WEBHOOK RECEIVED')

    try {
        const body = req.body

        if (body.object !== 'page') {
            return res.sendStatus(404)
        }

        for (const entry of body.entry || []) {
            for (const change of entry.changes || []) {

                if (change.field !== 'leadgen') continue

                const leadgenId = change.value.leadgen_id

                console.log('Lead ID:', leadgenId)

                // Fetch actual lead details from Meta
                const url = `https://graph.facebook.com/v27.0/${leadgenId}?fields=id,created_time,form_id,field_data&access_token=${process.env.META_PAGE_ACCESS_TOKEN}`

                const response = await fetch(url)
                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.error?.message || 'Failed to fetch lead'
                    )
                }

                // Extract form field values
                const getField = (name) =>
                    data.field_data?.find(
                        field => field.name === name
                    )?.values?.[0] || ''

                const lead = {
                    id: data.id,
                    name: getField('full_name'),
                    email: getField('email'),
                    phone: getField('phone_number'),
                    created_time: data.created_time
                }

                console.log('NEW LEAD:', lead)

                // Send lead to connected React Native clients
                const io = getIO()
                io.emit('new-lead', lead)
            }
        }

    } catch (error) {
        console.error('LEAD PROCESSING ERROR:', error.message)
    }

    return res.status(200).send('EVENT_RECEIVED')
})

export default router
