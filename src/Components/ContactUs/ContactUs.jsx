    import React from 'react'
    import Title from '../Title/Title'
    import assets from '../../assets/assets'
    import toast from 'react-hot-toast'

    const ContactUs = () => {

    const onSubmit = async (event) => {
        event.preventDefault()

        const formData = new FormData(event.target)
        formData.append("access_key", "152cbb29-9dcc-452f-bdac-61c2fb3aa9ff")

        try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
        })

        const data = await response.json()

        if (data.success) {
            toast.success("Thank you for your submission!")
            event.target.reset()
        } else {
            toast.error(data.message)
        }
        } catch (error) {
        toast.error(error.message)
        }
    }

    return (
        <div
        id="contact-us"
        className="flex flex-col items-center gap-7 px-4 sm:px-12
        lg:px-24 xl:px-40 pt-32 text-gray-700 dark:text-white"
        >
        <Title
            title="Reach out to us"
            desc="From content strategy to social media management, we have you covered."
        />

        <form
            onSubmit={onSubmit}
            className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
        >
            {/* Name */}
            <div>
            <p className="mb-2 text-sm font-medium">Your Name</p>
            <div className="flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                <img src={assets.person_icon} alt="person icon" />
                <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                className="w-full p-3 text-sm outline-none bg-transparent dark:text-white"
                />
            </div>
            </div>

            {/* Email */}
            <div>
            <p className="mb-2 text-sm font-medium">Your Email</p>
            <div className="flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                <img src={assets.email_icon} alt="email icon" />
                <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full p-3 text-sm outline-none bg-transparent dark:text-white"
                />
            </div>
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
            <p className="mb-2 text-sm font-medium">Message</p>
            <textarea
                name="message"
                rows="5"
                placeholder="Write your message"
                required
                className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300
                dark:border-gray-600 bg-transparent dark:text-white"
            />
            </div>

            {/* Button */}
            <button
            type="submit"
            className="sm:col-span-2 bg-primary text-white py-3 rounded-lg
            text-sm font-medium hover:opacity-90 transition"
            >
            Send Message
            </button>
        </form>
        </div>
    )
    }

    export default ContactUs
