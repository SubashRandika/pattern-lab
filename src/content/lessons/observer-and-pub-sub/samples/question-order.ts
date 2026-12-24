import { createBus } from './create-bus'

const passed = createBus<string>()

passed.tell('IC 7')
const stop = passed.listen((train) => console.log(`Bell: ${train}`))
passed.listen((train) => console.log(`Log: ${train}`))
passed.tell('RE 2')
stop()
passed.tell('S 5')
