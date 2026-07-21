import { useEffect, useState } from "react";

import { createBooking } from "../services/bookingApi";

import api from "../services/api";

import { getTelegram } from "../utils/telegram";

function BookingForm({
    service,
    userId,
    onBooked,
    onCancel
}) {

    const [bookingDate, setBookingDate] = useState("");

    const [bookingTime, setBookingTime] = useState("");

    const [availableTimes, setAvailableTimes] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const tg = getTelegram();

        if (!tg) return;

        tg.MainButton.setText("✅ Confirm Booking");

        tg.MainButton.show();

        tg.MainButton.onClick(() => {

            document
                .getElementById("bookingForm")
                ?.requestSubmit();

        });

        return () => {

            tg.MainButton.hide();

        };

    }, []);

    async function loadAvailableTimes(date) {

        if (!date) return;

        try {

            const response =
                await api.get(
                    `/bookings/available-times/${date}`
                );

            setAvailableTimes(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!bookingDate) {

            alert("Please select booking date");

            return;

        }

        if (!bookingTime) {

            alert("Please select booking time");

            return;

        }

        try {

            setLoading(true);

            await createBooking({

                user_id: userId,

                service_id: service.id,

                booking_date: bookingDate,

                booking_time: bookingTime

            });

            alert("✅ Booking Created Successfully");

            onBooked();

        } catch (error) {

            alert(error.response?.data?.message || "Booking Failed");

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="booking-form">

            <h2>

                Book {service.name}

            </h2>

            <form
                id="bookingForm"
                onSubmit={handleSubmit}
            >

                <label>

                    Select Date

                </label>

                <input

                    type="date"

                    value={bookingDate}

                    min={
                        new Date()
                            .toISOString()
                            .split("T")[0]
                    }

                    onChange={(e) => {

                        setBookingDate(e.target.value);

                        loadAvailableTimes(e.target.value);

                    }}

                />

                <label>

                    Select Time

                </label>

                <select

                    value={bookingTime}

                    onChange={(e) =>
                        setBookingTime(e.target.value)
                    }

                >

                    <option value="">

                        Select Time

                    </option>

                    {

                        availableTimes.map(time => (

                            <option
                                key={time}
                                value={time}
                            >

                                {time}

                            </option>

                        ))

                    }

                </select>

                <br />

                <button
                    type="submit"
                    disabled={loading}
                >

                    {

                        loading

                            ? "Booking..."

                            : "Confirm Booking"

                    }

                </button>

                <button
                    type="button"
                    onClick={onCancel}
                >

                    Cancel

                </button>

            </form>

        </div>

    );

}

export default BookingForm;