namespace UserManagementSystem.Core.Dtos.Message
{
    //STEP 18: NOW CREATING A DTO FOR MESSAGE: 
    public class CreateMessageDto
    {
        public string Text { get; set; }
        public string ReceiverUserName { get; set; }
    }
}
