class Api::Goals::StatusController < ApplicationController
  def index
    render json: Goal.status_options
  end
end
