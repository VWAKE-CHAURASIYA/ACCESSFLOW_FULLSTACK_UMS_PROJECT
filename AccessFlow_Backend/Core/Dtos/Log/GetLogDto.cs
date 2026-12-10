namespace UserManagementSystem.Core.Dtos.Log
{
    //STEP 17: CREATING A DTO, TO GET LOGIN INFO:
    public class GetLogDto
    {
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public string UserName { get; set; }
        public string Description { get; set; }
    }
}
