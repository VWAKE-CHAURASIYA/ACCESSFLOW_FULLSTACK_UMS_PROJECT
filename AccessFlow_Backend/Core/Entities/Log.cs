namespace UserManagementSystem.Core.Entities
{
    //STEP 5: HERE I CREATE, AN ENTITY FOR 'LOG' AS I NEED 'LOG PAGE' IN OUR APPLICATION, SO WE INHERIT THE BASE CLASS HERE, ALONG WITH ITS OWN PROPERTIES:
    public class Log: BaseEntity<long>
    {
        public string? UserName { get; set; }
        public string Description { get; set; }
    }
}
