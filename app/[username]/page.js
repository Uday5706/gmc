import React from 'react'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'

export async function generateMetadata({ params }) {
    const { username } = await params
  return {
    title: `Support ${username} - Get Me A Chai`,
  }
}

const Username = async ({ params }) => {

  // If the username is not present in the database, show a 404 page
  const { username } = await params
  const checkUser = async () => {
    await connectDb()
    let u = await User.findOne({ username: username })
    if (!u) {
      return notFound()
    }
  }
  await checkUser()



  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username
 
