using Moq;
using RestaurantChain.Api.Controllers;
using RestaurantChain.Application;


namespace ServicesTest
{
    public class RestaurantServiceTest
    {
        private readonly Mock<IRestaurantService> _restaurantMockService;
        private readonly RestaurantsController _restaurantsController;

        public RestaurantServiceTest()
        {
            _restaurantMockService = new Mock<IRestaurantService>();
            _restaurantsController = new RestaurantsController(_restaurantMockService.Object);
        }

        [Fact]
        public async Task RestaurantsAreExists()
        {
            _restaurantMockService.Setup(s => s.GetAllRestaurantsAsync("en", default).Result);

            var result = await _restaurantsController.GetAllRestaurants("en");

            Assert.NotNull(result.ToString());
        }
    }

}
