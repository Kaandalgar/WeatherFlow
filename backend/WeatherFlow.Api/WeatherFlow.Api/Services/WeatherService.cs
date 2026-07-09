using System.Text.Json;
using WeatherFlow.Api.Models;
using System.Text.Json.Serialization;

namespace WeatherFlow.Api.Services;

public class WeatherService
{
    private readonly HttpClient _httpClient;

    public WeatherService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<WeatherResponseDto?> GetWeatherByCityAsync(string city)
    {
        if (string.IsNullOrWhiteSpace(city))
            return null;

        var geoUrl =
            $"https://geocoding-api.open-meteo.com/v1/search?name={Uri.EscapeDataString(city)}&count=1&language=en&format=json";

        var geoResponse = await _httpClient.GetFromJsonAsync<GeoCodingResponse>(geoUrl);

        var location = geoResponse?.Results?.FirstOrDefault();

        if (location == null)
            return null;

        var forecastUrl =
            $"https://api.open-meteo.com/v1/forecast" +
            $"?latitude={location.Latitude.ToString(System.Globalization.CultureInfo.InvariantCulture)}" +
            $"&longitude={location.Longitude.ToString(System.Globalization.CultureInfo.InvariantCulture)}" +
            $"&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl" +
            $"&hourly=temperature_2m,weather_code" +
            $"&daily=weather_code,temperature_2m_max,temperature_2m_min" +
            $"&timezone=auto" +
            $"&forecast_days=7";

        var forecast = await _httpClient.GetFromJsonAsync<OpenMeteoForecastResponse>(forecastUrl);

        if (forecast == null || forecast.Current == null)
            return null;

        return new WeatherResponseDto
        {
            City = location.Name,
            Country = location.CountryCode,
            Condition = MapWeatherCodeToCondition(forecast.Current.WeatherCode),
            Description = MapWeatherCodeToDescription(forecast.Current.WeatherCode),
            Temp = Math.Round(forecast.Current.Temperature, 1),
            FeelsLike = Math.Round(forecast.Current.ApparentTemperature, 1),
            Humidity = forecast.Current.RelativeHumidity,
            WindSpeed = Math.Round(forecast.Current.WindSpeed, 1),
            Pressure = Math.Round(forecast.Current.Pressure, 0),

            Hourly = BuildHourlyForecast(forecast),
            Daily = BuildDailyForecast(forecast)
        };
    }

    private static List<HourlyForecastDto> BuildHourlyForecast(OpenMeteoForecastResponse forecast)
    {
        var result = new List<HourlyForecastDto>();

        if (forecast.Hourly == null)
            return result;

        var count = new[]
            {
                12,
                    forecast.Hourly.Time.Count,
                    forecast.Hourly.Temperature.Count,
                    forecast.Hourly.WeatherCode.Count
            }.Min();

        for (int i = 0; i < count; i++)
        {
            result.Add(new HourlyForecastDto
            {
                Time = i == 0 ? "Now" : DateTime.Parse(forecast.Hourly.Time[i]).ToString("HH:mm"),
                Temp = Math.Round(forecast.Hourly.Temperature[i], 1),
                Condition = MapWeatherCodeToCondition(forecast.Hourly.WeatherCode[i])
            });
        }

        return result;
    }

    private static List<DailyForecastDto> BuildDailyForecast(OpenMeteoForecastResponse forecast)
    {
        var result = new List<DailyForecastDto>();

        if (forecast.Daily == null)
            return result;

        var count = new[]
            {
                7,
                forecast.Daily.Time.Count,
                forecast.Daily.TemperatureMax.Count,
                forecast.Daily.TemperatureMin.Count,
                forecast.Daily.WeatherCode.Count
            }.Min();

        for (int i = 0; i < count; i++)
        {
            result.Add(new DailyForecastDto
            {
                Day = i == 0 ? "Today" : DateTime.Parse(forecast.Daily.Time[i]).ToString("ddd"),
                High = Math.Round(forecast.Daily.TemperatureMax[i], 1),
                Low = Math.Round(forecast.Daily.TemperatureMin[i], 1),
                Condition = MapWeatherCodeToCondition(forecast.Daily.WeatherCode[i])
            });
        }

        return result;
    }

    private static string MapWeatherCodeToCondition(int code)
    {
        return code switch
        {
            0 => "clear",
            1 or 2 or 3 => "clouds",
            45 or 48 => "mist",
            51 or 53 or 55 or 56 or 57 => "rain",
            61 or 63 or 65 or 66 or 67 or 80 or 81 or 82 => "rain",
            71 or 73 or 75 or 77 or 85 or 86 => "snow",
            95 or 96 or 99 => "thunderstorm",
            _ => "clouds"
        };
    }

    private static string MapWeatherCodeToDescription(int code)
    {
        return code switch
        {
            0 => "Clear sky",
            1 => "Mainly clear",
            2 => "Partly cloudy",
            3 => "Overcast",
            45 or 48 => "Foggy",
            51 or 53 or 55 => "Drizzle",
            56 or 57 => "Freezing drizzle",
            61 or 63 or 65 => "Rain",
            66 or 67 => "Freezing rain",
            71 or 73 or 75 => "Snowfall",
            77 => "Snow grains",
            80 or 81 or 82 => "Rain showers",
            85 or 86 => "Snow showers",
            95 => "Thunderstorm",
            96 or 99 => "Thunderstorm with hail",
            _ => "Unknown"
        };
    }

    private class GeoCodingResponse
    {
        [JsonPropertyName("results")]
        public List<GeoLocation>? Results { get; set; }
    }

    private class GeoLocation
    {
        [JsonPropertyName("name")]
        public string Name { get; set; } = string.Empty;

        [JsonPropertyName("latitude")]
        public double Latitude { get; set; }

        [JsonPropertyName("longitude")]
        public double Longitude { get; set; }

        [JsonPropertyName("country_code")]
        public string CountryCode { get; set; } = string.Empty;
    }

    private class OpenMeteoForecastResponse
    {
        [JsonPropertyName("current")]
        public CurrentWeather? Current { get; set; }

        [JsonPropertyName("hourly")]
        public HourlyWeather? Hourly { get; set; }

        [JsonPropertyName("daily")]
        public DailyWeather? Daily { get; set; }
    }

    private class CurrentWeather
    {
        [JsonPropertyName("temperature_2m")]
        public double Temperature { get; set; }

        [JsonPropertyName("relative_humidity_2m")]
        public int RelativeHumidity { get; set; }

        [JsonPropertyName("apparent_temperature")]
        public double ApparentTemperature { get; set; }

        [JsonPropertyName("weather_code")]
        public int WeatherCode { get; set; }

        [JsonPropertyName("wind_speed_10m")]
        public double WindSpeed { get; set; }

        [JsonPropertyName("pressure_msl")]
        public double Pressure { get; set; }
    }

    private class HourlyWeather
    {
        [JsonPropertyName("time")]
        public List<string> Time { get; set; } = new();

        [JsonPropertyName("temperature_2m")]
        public List<double> Temperature { get; set; } = new();

        [JsonPropertyName("weather_code")]
        public List<int> WeatherCode { get; set; } = new();
    }

    private class DailyWeather
    {
        [JsonPropertyName("time")]
        public List<string> Time { get; set; } = new();

        [JsonPropertyName("weather_code")]
        public List<int> WeatherCode { get; set; } = new();

        [JsonPropertyName("temperature_2m_max")]
        public List<double> TemperatureMax { get; set; } = new();

        [JsonPropertyName("temperature_2m_min")]
        public List<double> TemperatureMin { get; set; } = new();
    }
}