import { grantAdmin, openAccounts } from './accounts.js'

const email = process.argv[2]
if (!email) {
  console.error('Cách dùng: npm run grant-admin -- email-cua-ban')
  process.exitCode = 1
} else {
  const db = openAccounts()
  try {
    grantAdmin(db, email)
    console.log('Đã cấp quyền admin. Hãy đăng nhập lại.')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  } finally {
    db.close()
  }
}
