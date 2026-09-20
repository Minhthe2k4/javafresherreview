function GreetingMessage({ timeOfDay = "morning" }) {
    {
        if (timeOfDay == "morning") {
            return (
                <div>Chao buoi sang!</div>
            );
        } else if (timeOfDay == "afternoon") {
            return (
                <div>Chao buoi chieu</div>
            );
        } else if (timeOfDay == "evening") {
            return (
                <div>Chao buoi toi!</div>
            );
        }
    }
}

export default GreetingMessage;