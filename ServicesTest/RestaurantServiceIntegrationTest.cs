using Microsoft.AspNetCore.Mvc.Testing;
using RestaurantChain.Application;
using System.Net;
using System.Net.Http.Json;

namespace ServicesTest
{
    public class RestaurantServiceIntegrationTest : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly HttpClient _client;

        public RestaurantServiceIntegrationTest(WebApplicationFactory<Program> factory)
        {
            _client = factory.CreateClient();
        }


        [Fact]
        public async Task RestaurantsAreExistsIntg()
        {
            var response = await _client.GetAsync("api/restaurants");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            Assert.Equal("application/json; charset=utf-8", response.Content.Headers.ContentType?.ToString());

            var restaurants = await response.Content.ReadFromJsonAsync<IReadOnlyList<Restaurant>>();
            Assert.True(restaurants?.Count > 0);
            
        }

    }
}
