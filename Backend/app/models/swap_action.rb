class SwapAction < ApplicationRecord
  # Holds the swap agreement created by a mutual like, if any,
  # for the lifetime of this instance (not persisted).
  attr_accessor :matched_swap_agreement

  belongs_to :user
  belongs_to :book

  enum :action_type, { like: 0, dislike: 1, saved: 2 }

 validates :user, :book, :action_type, :created_time, presence: true

  after_create :check_for_match, if: :like?

  # Check if this "like" forms a mutual like with another user's book.
  # If so, create a pending SwapAgreement between the two users and books.
  def check_for_match
    liked_book_owner = book.owner

    # Do not attempt to match if the user likes their own book
    return if liked_book_owner == user

    # Find a reciprocal like where the owner of the liked book
    # has liked one of the current user's books.
    mutual_like = SwapAction.like
                             .joins(:book)
                             .where(user: liked_book_owner)
                             .where(books: { owner_id: user.id })
                             .first

    return unless mutual_like

    # Order users and books consistently so that we don't create duplicates
    user1, user2 = [user, liked_book_owner].sort_by(&:id)
    book1, book2 = [book, mutual_like.book].sort_by(&:id)

    # Avoid creating duplicate agreements for the same pair of users/books
    return if SwapAgreement.exists?(user1: user1, user2: user2, book1: book1, book2: book2)

    # Be defensive: never raise from this callback; if the agreement
    # is somehow invalid, just skip creating it so other saves still work.
    agreement = SwapAgreement.create(
      user1: user1,
      user2: user2,
      book1: book1,
      book2: book2,
      status: :pending,
      user1_acceptance: false,
      user2_acceptance: false,
      created_time: Time.current
    )

    # Expose the created agreement on this instance so controllers / callers
    # can see that a match was found.
    self.matched_swap_agreement = agreement if agreement&.persisted?
  end
end
