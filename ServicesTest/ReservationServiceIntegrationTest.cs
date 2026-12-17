using Microsoft.AspNetCore.Mvc.Testing;
using RestaurantChain.Application;
using System.Net;
using System.Net.Http.Json;

namespace ServicesTest;

public sealed class ReservationServiceIntegrationTest : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ReservationServiceIntegrationTest(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Theory]
    [InlineData("1", "en", HttpStatusCode.OK)]
    [InlineData("999", "en", HttpStatusCode.OK)]
    [InlineData("0", "en", HttpStatusCode.BadRequest)]
    [InlineData("-1", "en", HttpStatusCode.BadRequest)]
    [InlineData("abc", "en", HttpStatusCode.NotFound)]
    [InlineData("1", "e", HttpStatusCode.BadRequest)]
    [InlineData("1", "english", HttpStatusCode.BadRequest)]
    public async Task GetVisitorReservations_ReturnsExpectedStatus(
        string visitorId,
        string languageCode,
        HttpStatusCode expectedStatus)
    {
        var response = await _client.GetAsync(
            $"api/reservations/visitor/{visitorId}?languageCode={languageCode}");

        Assert.Equal(expectedStatus, response.StatusCode);

        if (response.StatusCode == HttpStatusCode.OK)
        {
            var reservations = await response.Content.ReadFromJsonAsync<IReadOnlyList<Reservation>>();
            Assert.NotNull(reservations);

            if (visitorId == "1")
            {
                Assert.True(reservations.Count > 0);
                Assert.All(reservations, reservation =>
                {
                    Assert.True(reservation.ReservationId > 0);
                    Assert.False(string.IsNullOrWhiteSpace(reservation.ReservationNumber));
                    Assert.False(string.IsNullOrWhiteSpace(reservation.TableCode));
                });
            }
            else
            {
                Assert.Empty(reservations);
            }
        }
    }
}
