import { promisify } from "node:util"
import { exec as execCb } from "node:child_process"
import * as core from "@actions/core"

import setupNodenv from "../setup-nodenv/index.js"

const exec = promisify(execCb)

function run() {
  return setupNodenv
    .then(() => exec("nodenv local"))
    .then((cmd) => core.setOutput("node-version", cmd.stdout.trim()))
}

const result = run()
result.catch(core.setFailed)

export default result
