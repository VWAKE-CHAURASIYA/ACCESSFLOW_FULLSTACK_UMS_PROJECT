namespace UserManagementSystem.Core.Dtos.Message
{
    //STEP 19: CREATING DTO, FOR GETTING THE MESSAGE FROM DTO: 
    public class GetMessageDto
    {
        public long Id { get; set; }
        public string SenderUserName { get; set; }
        public string ReceiverUserName { get; set; }
        public string Text { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}
