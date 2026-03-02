using System;
using Xunit;
using Brittany_Salon_Backend.Domain.Entities;

namespace Brittany_Salon_Backend.Tests.Review
{
    public class ReviewTests
    {
        [Fact]
        public void CreateReview_WithValidData_ShouldSetPropertiesCorrectly()
        {
            var review = new Review
            {
                ReviewId = 1,
                Comment = "Excelente servicio",
                Rating = 5,
                ImageUrl = "http://image.com/img.jpg",
                Response = "Gracias por su comentario",
                ReviewDate = new DateTime(2026, 2, 27),
                ClientId = 10,
                EmployeeId = 20
            };

            Assert.Equal(1, review.ReviewId);
            Assert.Equal("Excelente servicio", review.Comment);
            Assert.Equal(5, review.Rating);
            Assert.Equal("http://image.com/img.jpg", review.ImageUrl);
            Assert.Equal("Gracias por su comentario", review.Response);
            Assert.Equal(new DateTime(2026, 2, 27), review.ReviewDate);
            Assert.Equal(10, review.ClientId);
            Assert.Equal(20, review.EmployeeId);
        }

        [Fact]
        public void CreateReview_WithoutOptionalFields_ShouldAllowNulls()
        {
            var review = new Review
            {
                ReviewId = 2,
                Rating = 4,
                ReviewDate = DateTime.Now,
                ClientId = 11
            };

            Assert.Equal(2, review.ReviewId);
            Assert.Null(review.Comment);
            Assert.Equal(4, review.Rating);
            Assert.Null(review.ImageUrl);
            Assert.Null(review.Response);
            Assert.Equal(11, review.ClientId);
            Assert.Null(review.EmployeeId);
        }

        [Fact]
        public void SetComment_ShouldUpdateComment()
        {
            var review = new Review { Comment = "Buena atención" };
            review.Comment = "Atención mejorada";
            Assert.Equal("Atención mejorada", review.Comment);
        }

        [Fact]
        public void SetRating_ShouldUpdateRating()
        {
            var review = new Review { Rating = 3 };
            review.Rating = 5;
            Assert.Equal(5, review.Rating);
        }

        [Fact]
        public void SetResponse_ShouldUpdateResponse()
        {
            var review = new Review { Response = null };
            review.Response = "Gracias por su feedback";
            Assert.Equal("Gracias por su feedback", review.Response);
        }

        [Fact]
        public void SetImageUrl_ShouldUpdateImageUrl()
        {
            var review = new Review { ImageUrl = null };
            review.ImageUrl = "http://image.com/nueva.jpg";
            Assert.Equal("http://image.com/nueva.jpg", review.ImageUrl);
        }

        [Fact]
        public void SetReviewDate_ShouldUpdateDate()
        {
            var review = new Review { ReviewDate = new DateTime(2026, 1, 1) };
            review.ReviewDate = new DateTime(2026, 2, 27);
            Assert.Equal(new DateTime(2026, 2, 27), review.ReviewDate);
        }

        [Fact]
        public void SetEmployeeId_ShouldUpdateEmployeeId()
        {
            var review = new Review { EmployeeId = null };
            review.EmployeeId = 99;
            Assert.Equal(99, review.EmployeeId);
        }
    }
}
