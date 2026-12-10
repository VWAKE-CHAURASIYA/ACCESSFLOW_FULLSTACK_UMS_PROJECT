namespace UserManagementSystem.Core.Entities
{
    //STEP 6: CREATED A MESSAGE CLASS FOR ITS PROPERTIES, ALING WITH BASE ENTITIES:
    public class Message:BaseEntity<long>
    {
        public string SenderUserName { get; set; }
        public string ReceiverUserName { get; set; }
        public string Text { get; set; }
    }
}
