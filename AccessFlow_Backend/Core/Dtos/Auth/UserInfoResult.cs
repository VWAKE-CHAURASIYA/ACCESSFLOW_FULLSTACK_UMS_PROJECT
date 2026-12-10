namespace UserManagementSystem.Core.Dtos.Auth
{
    //STEP 12: CREATED A USER INFO RESULT, THAT IS RETURED TO FRONTEND: 
    public class UserInfoResult
    {
        public string Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string UserName { get; set; }
        public string Email { get; set; }
        public DateTime CreatedAt { get; set; }
        public IEnumerable<string> Roles { get; set; }  //IEnumerable is an interface, that are used to traverse or iterate on the collection, example like list, set etc. 
    }
}
